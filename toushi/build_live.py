# 運用レポートの自動更新（GitHub Actions から実行）
# 必要な Secrets: KANRI_PIN（リペア管理シートの「はち」のPIN）、TOUSHI_CONFIG（鍵と出資者の設定・JSON）
import json, os, sys, base64, hashlib, urllib.request, urllib.parse, datetime, re
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

API = 'https://script.google.com/macros/s/AKfycbxUl_pWIK4DaQoPvyZW0yp3tbiFjE3lXlGFzkzBjF-p7Hk6-mmx15SD2U8AE1PD2YcrYQ/exec'
NAME = 'はち'

def call(fn, args, tk=''):
    q = urllib.parse.urlencode({'fn': fn, 'cb': 'cb', 'rid': 'gha', 'tk': tk, 'args': json.dumps(args, ensure_ascii=False)})
    req = urllib.request.Request(API + '?' + q, headers={'User-Agent': 'Mozilla/5.0'})
    body = urllib.request.urlopen(req, timeout=120).read().decode('utf-8')
    m = re.search(r'cb\((.*)\)\s*;?\s*$', body, re.S)
    r = json.loads(m.group(1) if m else body)
    if not r.get('ok'):
        raise SystemExit('API error: ' + str(r.get('error'))[:200])
    return r.get('data')

cfg = json.loads(os.environ['TOUSHI_CONFIG'])
pin = os.environ['KANRI_PIN']
login = call('ownerLogin', [NAME, pin])
tk = login.get('token') if isinstance(login, dict) else login
data = call('getAll', [NAME], tk)
if not data or 'items' not in data:
    raise SystemExit('no items (login failed?)')

def num(v):
    try: return int(float(str(v).replace(',', '')))
    except: return 0

items = []
for i in data['items']:
    if i.get('ステータス') != '売却済': continue
    buy, sell = num(i.get('仕入値')), num(i.get('売却額'))
    if buy <= 0 or sell <= 0: continue
    fee = num(i.get('手数料')) + num(i.get('送料'))
    items.append(dict(name=i.get('型') or i.get('商品名') or '', brand=i.get('ブランド') or '', bd=str(i.get('仕入日') or ''), sd=str(i.get('売却日') or ''), buy=buy, sell=sell, profit=sell - buy - fee, fee=fee))
items.sort(key=lambda x: (x['bd'], x['sd']), reverse=True)

def slice_for(cap):
    sel, tb = [], 0
    for x in items:
        if tb >= cap: break
        sel.append(x); tb += x['buy']
    ts = sum(x['sell'] for x in sel); tp = sum(x['profit'] for x in sel)
    return dict(mode='recent', n=len(sel), buy=tb, sell=ts, fee=sum(x['fee'] for x in sel), profit=tp,
                rate=round(tp / tb * 100, 1) if tb else 0,
                items=[dict(name=x['name'], brand=x['brand'], buy=x['buy'], sell=x['sell'], profit=x['profit']) for x in sel])

UPD = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=9)).strftime('%Y-%m-%d')

def b64u(b): return base64.urlsafe_b64encode(b).decode().rstrip('=')
def kb(s): return base64.urlsafe_b64decode(s + '=' * (-len(s) % 4))
def enc(key, obj):
    pt = json.dumps(obj, ensure_ascii=False, sort_keys=True).encode()
    iv = hashlib.sha256(kb(key) + pt).digest()[:12]   # 中身が同じなら同じ暗号文（無駄な更新を出さない）
    return dict(iv=b64u(iv), ct=base64.b64encode(AESGCM(kb(key)).encrypt(iv, pt, None)).decode())

blobs, allp = {}, []
for p in cfg['people']:
    plan = [dict(slice_for(a), since=f, amount=a) for f, a in p['plan']]
    d = dict(name=p['name'], start=p['start'], payday=p.get('payday', 10), updated=UPD, plan=plan)
    blobs[p['id']] = enc(p['key'], d)
    allp.append(dict(id=p['id'], key=p['key'], **d))
blobs['owner'] = enc(cfg['owner'], dict(updated=UPD, people=allp))
out = os.path.join(os.path.dirname(__file__), 'd.json')
json.dump(blobs, open(out, 'w'), sort_keys=True)
print('ok', len(items), 'sold items;', [(p['name'], slice_for(p['plan'][-1][1])['rate']) for p in cfg['people']])

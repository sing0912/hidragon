#!/usr/bin/env python3
"""새 글을 올린 뒤 실행: sitemap.xml 의 모든 주소를 네이버·IndexNow(Bing 등)에 알린다.

사용: python3 scripts/indexnow.py            # sitemap 전체
      python3 scripts/indexnow.py URL ...    # 지정한 주소만
키 파일은 저장소 루트의 <32자리 16진수>.txt (내용 = 파일 이름). 구글은 IndexNow 미지원 → 서치 콘솔에서 색인 요청.
"""
import glob, json, os, re, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keys = [os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, "*.txt"))
        if re.fullmatch(r"[0-9a-f]{32}\.txt", os.path.basename(p))]
if not keys:
    sys.exit("IndexNow 키 파일이 없습니다")
key = keys[0]
urls = sys.argv[1:] or re.findall(r"<loc>(.*?)</loc>", open(os.path.join(ROOT, "sitemap.xml"), encoding="utf-8").read())
body = json.dumps({"host": "hidragon.net", "key": key,
                   "keyLocation": f"https://hidragon.net/{key}.txt", "urlList": urls}).encode()
for ep in ["https://searchadvisor.naver.com/indexnow", "https://api.indexnow.org/indexnow"]:
    req = urllib.request.Request(ep, data=body, headers={"Content-Type": "application/json; charset=utf-8"})
    try:
        print(ep, urllib.request.urlopen(req, timeout=20).status, f"({len(urls)}개)")
    except urllib.error.HTTPError as e:
        print(ep, "실패", e.code, e.read()[:200])

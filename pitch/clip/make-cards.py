# สร้างการ์ดเปิด/ปิดของคลิป 60 วินาที (1920x1080 PNG)  —  รัน: python make-cards.py
# แก้ชื่อทีม/ลำดับที่ตรงนี้ แล้วรันใหม่
PRESENTER = "ศิริกรณ์ กันขัติ์"   # ชื่อทีม/ผู้นำเสนอ (แก้ได้)
ORDER_NO = ""                      # ลำดับที่ เช่น "7" (เว้นว่างถ้ายังไม่รู้ จะไม่แสดง)

import os
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1920, 1080
BLUE, DARK, WHITE, SOFT = (37, 99, 235), (15, 23, 42), (255, 255, 255), (219, 234, 254)
F = "C:/Windows/Fonts/"
def font(name, size): return ImageFont.truetype(F + name, size)

def center(d, y, text, f, fill):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)

def gradient():
    img = Image.new("RGB", (W, H), BLUE)
    px = img.load()
    for y in range(H):
        t = y / H
        c = tuple(int(BLUE[i] * (1 - t) + (30, 64, 175)[i] * t) for i in range(3))
        for x in range(W): px[x, y] = c
    return img

# --- การ์ดเปิด 0-5 วินาที ---
img = gradient(); d = ImageDraw.Draw(img)
center(d, 250, "My Today", font("LeelawUI.ttf", 190), WHITE)
center(d, 500, "วันนี้ต้องทำอะไร?", font("LEELAWDB.TTF", 120), WHITE)
center(d, 700, "One Life, One Workspace", font("LeelawUI.ttf", 56), SOFT)
img.save(os.path.join(HERE, "card-open.png"))

# --- การ์ดปิด 60-65 วินาที ---
img = gradient(); d = ImageDraw.Draw(img)
center(d, 230, "My Today", font("LeelawUI.ttf", 170), WHITE)
center(d, 450, "One Life, One Workspace", font("LeelawUI.ttf", 64), SOFT)
d.line([(760, 590), (1160, 590)], fill=SOFT, width=3)
center(d, 640, "ผู้นำเสนอ: " + PRESENTER, font("LEELAWDB.TTF", 64), WHITE)
if ORDER_NO: center(d, 740, "ลำดับที่ " + ORDER_NO, font("LeelawUI.ttf", 52), SOFT)
center(d, 900, "my-today-project-pi.vercel.app", font("LeelawUI.ttf", 44), SOFT)
img.save(os.path.join(HERE, "card-close.png"))
print("ok")

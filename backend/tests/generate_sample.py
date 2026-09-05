"""Create a raster-only Russian PDF used for manual end-to-end verification."""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


destination = Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/russian-archive-scan.pdf")
font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
bold_path = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
font = ImageFont.truetype(font_path, 33)
small = ImageFont.truetype(font_path, 27)
bold = ImageFont.truetype(bold_path, 42)

pages = []
for page_number in (1, 2):
    image = Image.new("RGB", (1654, 2339), "#f5f3eb")
    draw = ImageDraw.Draw(image)
    draw.rectangle((85, 70, 1565, 2255), outline="#a9a79d", width=2)
    draw.text((130, 115), "ГЕОЛОГИЧЕСКИЙ ОТЧЁТ", font=bold, fill="#242624")
    draw.text((1320, 120), f"Лист {page_number}", font=small, fill="#565854")
    y = 245
    lines = [
        "Министерство геологии СССР. Алтайская экспедиция.",
        "Материалы разведки месторождения за 1950 год.",
        "Масштаб карты 1:50000. Скважина M-44-96-A.",
        "Проведён химический анализ образцов горной породы.",
        "Значения Fe2O3, SiO2 и MnO сверены с журналом проб.",
        "Геологичеекой партией исследованы новые отложения.",
    ]
    for line in lines:
        draw.text((145, y), line, font=font, fill="#343633")
        y += 62

    draw.text((145, y + 20), "ТАБЛИЦА ХИМИЧЕСКОГО АНАЛИЗА", font=bold, fill="#292b29")
    table_top = y + 100
    columns = [145, 540, 900, 1240, 1505]
    rows = [table_top + index * 80 for index in range(5)]
    for x in columns:
        draw.line((x, rows[0], x, rows[-1]), fill="#303230", width=5)
    for row_y in rows:
        draw.line((columns[0], row_y, columns[-1], row_y), fill="#303230", width=5)
    table_data = [
        ["Проба", "SiO2", "Fe2O3", "MnO"],
        ["A-17", "76,40", "0,26", "0,08"],
        ["A-18", "74,10", "0,31", "0,11"],
        ["A-19", "75,05", "0,29", "0,09"],
    ]
    for row_index, row in enumerate(table_data):
        for column_index, value in enumerate(row):
            draw.text((columns[column_index] + 18, rows[row_index] + 20), value, font=small, fill="#252725")

    # Deliberately faint line: expected to receive lower OCR confidence.
    draw.text((145, rows[-1] + 100), "Примечание: повреждённый фрагмент требует ручной проверки.", font=small, fill="#aaa99f")
    draw.ellipse((1220, 1850, 1480, 2110), outline="#8f6157", width=8)
    draw.text((1265, 1950), "АРХИВ", font=bold, fill="#95665c")
    pages.append(image)

destination.parent.mkdir(parents=True, exist_ok=True)
pages[0].save(destination, "PDF", save_all=True, append_images=pages[1:], resolution=200)
print(destination)

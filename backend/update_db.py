import json

# Data transcribed from the spreadsheet
# Category, Link, Original Price, Title (Armenian), Discount Price, Image Link

raw_data = [
    # WM (Washing Machines)
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f2y1hypq5p.html", "229 000 ֏", "Լվացքի մեքենա LG F2Y1HYPQ5P", "149 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunis/Lvacqi%20Meqena/%20LG%20F2Y1HYPQ5P%20(2)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f2y1hyp6j.html", "249 000 ֏", "Լվացքի մեքենա LG F2Y1HYP6J", "179 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunis/Lvacqi%20Meqena/LG%20F2Y1HYP6J%20%20(1)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f2y1typq5p.html", "259 000 ֏", "Լվացքի մեքենա LG F2Y1TYPQ5P", "219 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2026/Hunvar/Lvacqi%20Meqena/LG%20F2Y1TYPQ5P-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f2y1typ6jp.html", "269 000 ֏", "Լվացքի մեքենա LG F2Y1TYP6JP", "229 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Dektember/Lvacqi%20Meqena/F2Y1TYP6JP%20(4)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f2v7gwl1w.html", "319 000 ֏", "Լվացքի մեքենա LG F2V7GWL1W", "269 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Hoktember/Lvacqi%20Meqena/F2V7GWL1W%20%20(2)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f4v5vyl0w.html", "369 000 ֏", "Լվացքի մեքենա LG F4V5VYL0W", "289 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Hulis/Lvacqi%20Meqena/F4V5VYL0W%20(2)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-l5c0905psgc.html", "409 000 ֏", "Լվացքի մեքենա LG L5C0905PSGC", "347 700 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Dektember/Lvacqi%20Meqena/L5C0905PSGC%20(3)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-l9c1107pbgc.html", "479 000 ֏", "Լվացքի մեքենա LG L9C1107PBGC", "399 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Noyember/Lvacqi%20Meqena/L9C1107PBGC%20%20(10)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f15l9dgd.html", "569 000 ֏", "Լվացքի մեքենա LG F15L9DGD", "484 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/April/Lvacqi%20Meqena/LG%20F15L9DGD%20%20(2)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-f20l2crv2e2.html", "", "Լվացքի մեքենա LG F20L2CRV2E2", "849 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/Mart/LG%20F20L2CRV2E2-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-w4w8bvpkzhm.html", "", "Լվացքի մեքենա LG W4W8BVPKZHM", "1 499 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunvar/Lvacqi%20Meqena/W4W8BVPKZHM%20(1)-2000x1500.webp"),
    ("wm", "https://vega.am/am/lvatski-mekena-lg-w1s1cvk2ehm.html", "", "Լվացքի մեքենա LG W1S1CVK2EHM", "1 699 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunvar/Lvacqi%20Meqena/W1S1CVK2EHM%20(11)-2000x1500.webp"),

    # REF (Refrigerators)
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b355plmb.html", "", "Սառնարան LG GR-B355PLMB", "259 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Mayis/Sarnaran/GR-B355PLMB%20(4)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gn-b422plgb.html", "339 000 ֏", "Սառնարան LG GN-B422PLGB", "289 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/April/Sarnaran/%20LG%20GN-B422PLGB%20%20(6)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b459fmfw.html", "399 000 ֏", "Սառնարան LG GR-B459FMFW", "299 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Dekteber/Sarnaran/GR-B459FMFW%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b459fvfw.html", "399 000 ֏", "Սառնարան LG GR-B459FVFW", "299 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Noyember/Sarnaran/GR-B459FVFW%20(3)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b459fqfw.html", "399 000 ֏", "Սառնարան LG GR-B459FQFW", "319 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Noyember/Sarnaran/LG%20GR-B459FQFW%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gn-b502plgb.html", "379 000 ֏", "Սառնարան LG GN-B502PLGB", "322 200 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Hoktember/Sarnaran/B502PLGB-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b509fmfw.html", "449 000 ֏", "Սառնարան LG GR-B509FMFW", "339 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Noyember/Sarnaran/LG%20GR-B509FMFW%20(1)-2000x1500.webp"),
    ("ref", "http://vega.am/am/sarhnaran-lg-gr-b509fqfw.html", "449 000 ֏", "Սառնարան LG GR-B509FQFW", "339 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Noyember/Sarnaran/LG%20GR-B459FQFW%20(5)235-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b642pffq.html", "439 000 ֏", "Սառնարան LG GR-B642PFFQ", "379 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Dekteber/Sarnaran/gr-b642pffq%20(11)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b509fvfw.html", "449 000 ֏", "Սառնարան LG GR-B509FVFW", "399 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Noyember/Sarnaran/GR-B509FVFW%20(4)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gn-c752hqcm.html", "499 000 ֏", "Սառնարան LG GN-C752HQCM", "424 200 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Petrvar/Sarnaran/LG%20GN-C752HQCM%202-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gn-c752hvcm.html", "", "Սառնարան LG GN-C752HVCM", "479 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Hunvar/Sarnaran/LG%20GN-C752HVCM%20(3)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b589bqcm.html", "579 000 ֏", "Սառնարան LG GR-B589BQCM", "499 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Ogostos/Sarnaran/B589BQCM%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-f589blcm.html", "599 000 ֏", "Սառնարան LG GR-F589BLCM", "509 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/April/Sarnaran/LG%20GR-F589BLCM%20%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gn-c732sggm.html", "599 000 ֏", "Սառնարան LG GN-C732SGGM", "509 200 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Hulis/Sarnaran/LG%20GN-C732SGGM%20%20(6)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-h842hlhm.html", "699 000 ֏", "Սառնարան LG GR-H842HLHM", "569 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunis/Sarnaran/GR-H842HLHM%20%20(3)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b257kljw.html", "729 000 ֏", "Սառնարան LG GR-B257KLJW", "599 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Mayis/Sarnaran/LG%20GR-B257KLJW%20%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-v479qgkw.html", "759 000 ֏", "Սառնարան LG GR-V479QGKW", "649 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hoktember/Sarnaran/GR-V479QGKW%20(1)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-l257klkw.html", "789 000 ֏", "Սառնարան LG GR-L257KLKW", "670 700 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Mayis/Sarnaran/LG%20GR-L257KLKW%20(2)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-b22fflzb.html", "899 000 ֏", "Սառնարան LG GR-B22FFLZB", "759 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Ogostos/Sarnaran/LG%20GR-B22FFLZB%20%20(1)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-x267cqes.html", "1 459 000 ֏", "Սառնարան LG GR-X267CQES", "1 240 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Ogostos/Sarnaran/GR-X267CQES%20(1)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-x267cqew.html", "1 459 000 ֏", "Սառնարան LG GR-X267CQEW", "1 274 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hunvar/Sarnaran/LG%20GR-X267CQEW%20%20(7)-2000x1500.webp"),
    ("ref", "https://vega.am/am/sarhnaran-lg-gr-a34fdmkj.html", "", "Սառնարան LG GR-A34FDMKJ", "2 499 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hulis/Sarnaran/GR-A34FDMKJ%20%20(1)-2000x1500.webp"),

    # DW (Dishwashers)
    ("dishwasher", "https://vega.am/am/spask-lvatsogh-mekena-lg-dfc513fw.html", "399 000 ֏", "Սպասք լվացող մեքենա LG DFC513FW", "339 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Mart/Spasq%20Lvacox%20Meqena/LG%20DFC513FW%20%20(7)-2000x1500.webp"),
    ("dishwasher", "https://vega.am/am/spask-lvatsogh-mekena-lg-dfc513fv.html", "", "Սպասք լվացող մեքենա LG DFC513FV", "419 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Mart/Spasq%20Lvacox%20Meqena/DFC513FV%20%20(2)-2000x1500.webp"),
    ("dishwasher", "https://vega.am/am/spask-lvatsogh-mekena-lg-dfc435fp.html", "", "Սպասք լվացող մեքենա LG DFC435FP", "499 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Dekteber/Spasq%20Lvacox%20Meqena/DFC435FP%20(3)-2000x1500.webp"),

    # MWO (Microwaves)
    ("microwave", "https://vega.am/am/mikroalikayin-varharan-lg-ms-2336gih.html", "79 000 ֏", "Միկրոալիքային վառարան LG MS-2336GIH", "59 000 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/Petrvar/MS2336GIH%20(2)-2000x1500.webp"),
    ("microwave", "https://vega.am/am/mikroalikayin-varharan-lg-ms-3032jas.html", "109 000 ֏", "Միկրոալիքային վառարան LG MS-3032JAS", "89 400 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/September/Mikroaliqayi%20Vararan/MS-3032JAS%20(9)-2000x1500.webp"),

    # VCC (Vacuum Cleaners)
    ("vc", "https://vega.am/am/poshekowl-lg-vk69662n.html", "45 900 ֏", "Փոշեկուլ LG VK69662N", "40 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Noyember/Poshekul/VK69662N%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/poshekowl-lg-vc5320nntr.html", "54 900 ֏", "Փոշեկուլ LG VC5320NNTR", "48 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Noyember/Poshekul/VC5320NNTR%20%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/poshekowl-lg-vc5420nhtcg.html", "69 900 ֏", "Փոշեկուլ LG VC5420NHTCG", "62 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Hoktember/Poshekul/VC5420NHTCG%20%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/poshekowl-lg-vc83209uhas.html", "99 900 ֏", "Փոշեկուլ LG VC83209UHAS", "89 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Noyember/Poshekul/VC83209UHAS%20%20(2)-2000x1500.webp"),
    ("vc", "https://vega.am/am/poshekowl-lg-vk89609hq.html", "99 900 ֏", "Փոշեկուլ LG VK89609HQ", "89 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Noyember/Poshekul/VK89609HQ%20%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/poshekowl-lg-vc83209uha.html", "102 900 ֏", "Փոշեկուլ LG VC83209UHA", "92 600 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Noyember/Poshekul/VC83209UHA%20(2)-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9lslim.html", "119 900 ֏", "Անլար փոշեկուլ LG A9LSLIM", "105 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2025/Noyember/Anlar%20Poshekul/A9LSLIM-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9n-prime.html", "165 900 ֏", "Անլար փոշեկուլ LG A9N-PRIME", "148 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Hulis/Anlar%20Poshekul/LG%20A9N-PRIME%20%20(9)-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9n-core.html", "259 000 ֏", "Անլար փոշեկուլ LG A9N-CORE", "199 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Hunis/Anlar%20Poshekul/LG%20A9N-CORE%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9k-pro1.html", "319 900 ֏", "Անլար փոշեկուլ LG A9K-PRO1", "271 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2023/Hulis/Anlar%20Poshekul/LG%20A9K-PRO1%20%20(14)-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9k-max1.html", "389 900 ֏", "Անլար փոշեկուլ LG A9K-MAX1", "299 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Hunis/Anlar%20Poshekul/LG%20A9K-MAX1%20(1)-2000x1500.webp"),
    ("vc", "https://vega.am/am/anlar-poshekowl-lg-a9t-ultra2.html", "559 900 ֏", "Անլար փոշեկուլ LG A9T-ULTRA2", "447 900 ֏", "https://vega.am/image/cachewebp/catalog/1HRACH/2020/2021/2024/Petrvar/Anlar%20Poshekul/A9T-ULTRA2%20%20(2)-2000x1500.webp"),
]

def update_db():
    with open('db.json', 'r', encoding='utf-8') as f:
        db = json.load(f)
    
    new_products = []
    pid = 1
    for cat, link, old_price, name, price, img in raw_data:
        # Extract code from name or link
        code = name.split(' ')[-1]
        
        prod = {
            "id": pid,
            "code": code,
            "name": name,
            "categoryId": cat,
            "image": img,
            "price": price,
            "originalPrice": f"WAS {old_price}" if old_price else "",
            "priceNote": "SAVE UPTO ..." if old_price else "",
            "isOffer": True if old_price else False,
            "url": link,
            "learnMoreUrl": link
        }
        new_products.append(prod)
        pid += 1
    
    db['products'] = new_products
    
    with open('db.json', 'w', encoding='utf-8') as f:
        json.dump(db, f, indent=4, ensure_ascii=False)

if __name__ == "__main__":
    update_db()

# AI Communication Governance MVP

Bu proje, `ai_communication_governance_design_spec.docx` dokümanındaki MVP ekranlarını ve tasarım prensiplerini temel alan desktop-first bir frontend prototiptir.

## Kapsam

- Mail Composer + AI paneli (S1)
- Send Warning Modal (S2)
- Manager Approval Dashboard (S3)
- Analytics Dashboard (S4)
- Communication DNA Settings (S5)
- Employee Coaching (S6)
- Landing Hero (S7)
- Design token dosyası: `tokens.json`

## Çalıştırma

1. Proje klasörüne girin:
   ```bash
   cd /Users/yigitaydin/Downloads/Politech
   ```
2. Basit bir local server açın:
   ```bash
   python3 -m http.server 4173
   ```
3. Tarayıcıda açın:
   - `http://localhost:4173`

## Dosyalar

- `index.html`: Tüm ekranlar ve bileşen iskeleti
- `styles.css`: Tasarım token'larına dayalı stil sistemi
- `app.js`: Ekran geçişleri ve modal/rewrite etkileşimleri
- `tokens.json`: Dokümandan birebir alınmış design token seti

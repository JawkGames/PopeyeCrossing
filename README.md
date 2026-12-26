# Popeye Crossing — Harbor Crossing
Original 3D harbor lane-crossing arcade with 30 rescue routes in six maritime environments. Hop between road lanes and moving ferry platforms, time traffic gaps, ride real sideways platform transport and reach safe docks. Spinach permits temporary swimming and protects against traffic. Complete the checkpoints and reach the final lighthouse. Shared sailor model, original routes/assets, local campaign progression and outfits.

## Run
`npm ci` and `npm run build`; serve web/. `npx cap sync` synchronizes included Android/iOS sources. Separate native AdMob apps and three ad units each. Web rewards simulated; no real device ad/FPS verification or store submission.

## QA
`npm test` validates all 30 dynamic crossing routes, ferry carriage, collision and reward continuation. `npm run check` tests actual touch hops, keyboard, spinach, full crossing and pause/reward. Store contains seven actual gameplay captures, icon and feature graphic.

## Jawk Games — UI / ses ve AAB öncesi kontrol
- Mevcut kapak yükleme ilerledikçe soldan sağa renklenir. Web: sağ üst tam ekran / O; destekleyen tarayıcıda portre kilidi. Native: sistem çubukları gizlenir, iOS ana ekran çizgisi otomatik gizlenir.
- Ses ayarı: müzik + efekt → yalnız efekt → sessiz → ilk durum. Seçim kayıtlıdır. Arka plana geçince, odak kaybolunca veya tam ekran reklamdayken ses üretilmez.
- **AAB almadan önce** tüm oyun içi arayüz, öğretici, mesaj ve açıklamalar şu 16 dile çevrilip test edilecek: en-US, tr-TR, es-ES, fr-FR, de-DE, pt-BR, ru-RU, id, vi, ja-JP, zh-CN, ko-KR, hi-IN, ar, bn-BD, ur. Bu güncellemede çeviri yapılmadı. Dil seçimi açılır liste; mevcut İngilizce/Türkçe korunur. Popeye adı değişmez.
- Sesler mevcut projedeki özgün prosedürel efekt ve müzik kodudur (`src/audio.js`); yeni ses/görsel varlığı eklenmedi. Mağaza yayını veya AAB işlemi yapılmadı.

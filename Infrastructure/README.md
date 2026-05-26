# Infrastructure Katmanı

Bu katman, uygulamanın dış dünya ile iletişim kuran teknik uygulamalarını barındırır.

## Sorumluluklar

- E-posta, SMS veya push bildirim gönderme gibi dış servis entegrasyonları
- Domain katmanında tanımlanan interface'lerin somut (concrete) sınıflarla implementasyonu
- Dosya sistemi, veritabanı veya üçüncü parti API bağlantıları

## Bağımlılık

**Domain** katmanındaki interface'lere bağımlıdır. Application veya Presentation katmanlarına bağımlı olmamalıdır.

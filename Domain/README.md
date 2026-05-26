# Domain Katmanı

Bu katman, uygulamanın çekirdek iş modelini ve sözleşmelerini içerir.

## Sorumluluklar

- Temel entity'ler: `Duyuru`, `Öğrenci`, `Öğretmen` vb.
- Repository ve bildirim gibi dış bağımlılıklar için interface tanımları
- İş kurallarının taşındığı domain mantığı (mümkün olduğunca burada)

## Bağımlılık

Hiçbir dış katmana bağımlı değildir. Projedeki en iç katmandır.

# Application Katmanı

Bu katman, iş kurallarını ve uygulama akışını yöneten servisleri barındırır.

## Sorumluluklar

- Duyuru oluşturma, öğrenci/öğretmen yönetimi gibi use case'ler
- Domain entity'leri üzerinde iş kurallarının uygulanması
- Infrastructure katmanındaki arayüzleri (interface) kullanarak dış servisleri tetikleme

## Bağımlılık

**Domain** katmanına ve **Infrastructure** arayüzlerine (Domain içinde tanımlı) bağımlıdır. Somut altyapı sınıflarına doğrudan bağımlı olmamalıdır.

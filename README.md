# Renascer — App de Acompanhamento

App mobile em React Native / Expo para acompanhar sua jornada de 61 dias.

## Pré-requisitos

- Node.js 18+ instalado
- Celular com o app **Expo Go** instalado:
  - Android: https://play.google.com/store/apps/details?id=host.exp.exponent
  - iOS: https://apps.apple.com/app/expo-go/id982107779

---

## Como rodar

```bash
# 1. Entre na pasta do projeto
cd renascer

# 2. Instale as dependências
npm install

# 3. Inicie o servidor
npx expo start
```

Vai aparecer um **QR Code** no terminal.

- **Android**: abra o app Expo Go e escaneie o QR Code
- **iPhone**: use a câmera padrão para escanear o QR Code

O app vai abrir direto no seu celular.

---

## Para gerar o APK (Android) — sem publicar na loja

```bash
# Instale o EAS CLI
npm install -g eas-cli

# Login na conta Expo (gratuito)
eas login

# Configure o build
eas build:configure

# Gere o APK
eas build -p android --profile preview
```

O link para baixar o APK vai aparecer após o build terminar.

---

## Estrutura do projeto

```
renascer/
├── App.js                    # Navegação principal
├── app.json                  # Config do Expo
├── src/
│   ├── theme.js              # Cores e fases
│   ├── utils/
│   │   └── storage.js        # AsyncStorage + lógica
│   └── screens/
│       ├── WelcomeScreen.js  # Tela inicial / Dia 0
│       ├── HomeScreen.js     # Dashboard principal
│       ├── CheckInScreen.js  # Check-in diário
│       └── JournalScreen.js  # Histórico / Diário
```

---

## Fases da jornada

| Fase | Dias | Regra |
|------|------|-------|
| 0 | Dia 0 | Despedida consciente |
| 1 | 1–15 | Pornografia proibida |
| 2 | 16–30 | Corte visual total |
| 3 | 31–60 | Máx. 1x por dia |
| 4 | 61–90 | Dia sim, dia não |

Se falhar: recua uma fase. Diário preservado.

---

Todos os dados ficam **apenas no seu dispositivo**.

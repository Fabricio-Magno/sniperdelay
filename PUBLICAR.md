# 🚀 Como Publicar o Site do SniperDelay na Vercel (via GitHub)

Esta pasta (**`SniperDelay-Site`**) já está configurada como um repositório Git próprio (`branch: main`) e com o `vercel.json` pronto para produção.

---

## Passo 1 — Criar o repositório no GitHub
1. Acesse **[github.com/new](https://github.com/new)**.
2. Em **Repository name**, digite `sniperdelay-site` (pode deixar **Public** ou **Private**).
3. **Não marque** README, `.gitignore` nem licença (o repositório local já tem tudo pronto).
4. Clique em **Create repository**.

---

## Passo 2 — Enviar o site para o GitHub
Abra o PowerShell na pasta `SniperDelay-Site` e rode os comandos abaixo (trocando `SEU-USUARIO` pelo seu usuário do GitHub):

```powershell
git remote add origin https://github.com/SEU-USUARIO/sniperdelay-site.git
git push -u origin main
```

---

## Passo 3 — Publicar na Vercel (1 clique)
1. Acesse **[vercel.com/new](https://vercel.com/new)** com sua conta da Vercel.
2. Clique em **Import** ao lado do repositório **`sniperdelay-site`**.
3. Deixe as configurações padrão (**Framework Preset: Other**, sem comando de build) e clique em **Deploy**.
4. Em poucos segundos seu site estará no ar com HTTPS automático (ex.: `https://sniperdelay-site.vercel.app`).

---

## 💡 Atualizações futuras (Deploy Automático)
Sempre que você editar qualquer texto, preço, vídeo ou imagem no site, basta rodar:

```powershell
git add .
git commit -m "Atualiza site"
git push
```

A Vercel detecta o push e atualiza o site no ar automaticamente em segundos.

## 🌐 Domínio Próprio (Opcional)
Para usar um domínio como `sniperdelay.com.br`, abra o projeto no painel da Vercel ➔ **Settings** ➔ **Domains** e siga o apontamento de DNS indicado.

# gunnerius

Trabzon ile ilgili kısa dikey videolar (reels) hazırlama projesi.

## Video üretimi: papercut-explainer

[0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) (MIT) bu projeye `papercut-explainer/` klasörü olarak eklendi.
Dokuman: `papercut-explainer/README.md`, lisans notları: `papercut-explainer/THIRD_PARTY.md` (Remotion'un kendi lisansı var).

- Skill'ler `.claude/skills/` altında (symlink), sahne ajanı `.claude/agents/papercut-scene.md`.
- Kütüphane yolu: `export PAPERCUT_LIB="$PWD/papercut-explainer/library"` (skill'ler bu değişkeni okur).
- Bölümler `trabzon/episodes/NN-slug/` altında üretilir:
  `$PAPERCUT_LIB/new_episode.sh trabzon NN-slug CompId out-name`
- Gereksinimler: Node 20+, npm, ffmpeg, rsync, Python 3.
- Örnek istek: "Sümela Manastırı hakkında 25 saniyelik bir reel yap, anahtar kelime TRABZON."
- Anlatım dili Türkçe olacak; skill'lere script/seslendirme için Türkçe istendiğini belirt.

import type { Metadata } from "next";
import Link from "next/link";

const release = {
  version: "1.2.0",
  filename: "OBS-ReStart-Windows.zip",
  path: "/downloads/obs-restart/1.2.0/OBS-ReStart-Windows.zip",
  sha256: "b0347d221c68d11867e5734e11b6f3d79c8a107f4434c54920559a45d37103b1",
};

export const metadata: Metadata = {
  title: "OBS再起動ツール | りゅーの遊び場",
  description: "ショートカットでOBS Studioを再起動するWindows用の非公式ツールです。",
};

export default function ObsRestartPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-12 pt-6 sm:pt-12">
      <Link href="/" className="text-sm font-medium text-lime-800 underline underline-offset-4">
        ← りゅーの遊び場
      </Link>

      <section className="mt-6 rounded-3xl border border-lime-200 bg-lime-50 p-6 sm:p-10">
        <h1 className="text-3xl font-bold tracking-tight text-lime-950 sm:text-5xl">
          OBS再起動ツール
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-zinc-700">
          ゲームやブラウザを操作しているときも、ショートカットでOBS Studioを再起動できます。
          キーの組み合わせと、OBSを操作しているときだけ有効にするかを設定画面で選べます。
        </p>
        <a
          href={release.path}
          download={release.filename}
          className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-lime-800 px-6 py-3 font-semibold text-white transition hover:bg-lime-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-800"
        >
          Windows版をダウンロード
        </a>
        <p className="mt-3 text-sm text-zinc-600">v{release.version} · ZIP</p>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-bold text-lime-950">使い方</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-zinc-700">
          <li>ZIPを展開して <code className="break-all">OBS-ReStart.exe</code> を起動します。</li>
          <li>
            キーを変える場合は「キーを入力」を選び、使いたい組み合わせを押します。
            使える範囲を選び、変更したら「保存」を押します。初期設定は <kbd className="font-semibold">Ctrl + Alt + Shift + R</kbd> です。
          </li>
          <li>OBSを起動してショートカットを押します。OBSの終了を待ってから、同じOBSを開き直します。</li>
        </ol>
        <p className="mt-4 text-zinc-700">
          「トレイにしまう」のあと、同じEXEをもう一度起動すると設定を開けます。
          タスクバーの通知領域にある緑色の矢印アイコンからも開けます。
          再起動すると録画や配信は終了します。
        </p>
        <p className="mt-3 text-zinc-700">
          PCを起動するたびに使う場合は「Windowsにサインインしたときに自動起動する」をオンにして保存します。
          次のサインインから通知領域に表示されます。
        </p>
        <p className="mt-2 text-sm text-zinc-600">旧版から更新する場合は、通知領域のメニューで旧版を終了してから新版を起動してください。</p>
      </section>

      <section className="mt-9">
        <h2 className="text-xl font-bold text-lime-950">再起動後にプロジェクターを復元する</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 leading-relaxed text-zinc-700">
          <li>OBSの「設定」→「一般」→「プロジェクター」で「終了時にプロジェクターを保存する」をオンにします。</li>
          <li>復元したいプロジェクターを開いたまま、このツールのショートカットでOBSを再起動します。</li>
        </ol>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          この設定はOBSを手動で起動したときにも効きます。
          <a href="https://obsproject.com/kb/power-of-projectors" className="ml-1 font-medium text-lime-800 underline underline-offset-4">
            OBS公式のプロジェクターガイド
          </a>
        </p>
      </section>

      <section className="mt-8 border-t border-lime-200 pt-5 text-sm leading-relaxed text-zinc-600">
        <p>
          Windows用の非公式ツールです。OBS Studio本体は
          <a href="https://obsproject.com/download" className="font-medium text-lime-800 underline underline-offset-4">
            OBS Projectの公式サイト
          </a>
          から入手してください。
        </p>
        <details className="mt-3">
          <summary className="cursor-pointer text-lime-800">ZIPのSHA-256</summary>
          <code className="mt-2 block break-all">{release.sha256}</code>
        </details>
      </section>
    </article>
  );
}

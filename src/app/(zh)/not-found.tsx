import Link from "next/link";

export default function ZhNotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-7 lg:px-12">
      <h1 className="text-3xl font-semibold text-ink">未找到页面</h1>
      <p className="mt-3 text-muted">这个地址没有对应的作品集页面。</p>
      <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline">
        返回首页
      </Link>
    </main>
  );
}

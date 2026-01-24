export default function FooterBar() {
  return (
    <footer className="w-full bg-[#0f1f1f]">
      <div className="max-w-7xl mx-auto h-[72px] flex items-center justify-center relative">
        {}
        <div className="flex gap-6 text-white opacity-80">
          {}
          <svg className="w-4 h-4 hover:opacity-100 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23.5 6.2s-.2-1.7-.9-2.4c-.8-.9-1.7-.9-2.1-1C17.6 2.5 12 2.5 12 2.5h0s-5.6 0-8.5.3c-.4.1-1.3.1-2.1 1-.7.7-.9 2.4-.9 2.4S0 8.1 0 10v1.9c0 1.9.5 3.8.5 3.8s.2 1.7.9 2.4c.8.9 1.9.9 2.4 1 1.7.2 7.2.3 7.2.3s5.6 0 8.5-.3c.4-.1 1.3-.1 2.1-1 .7-.7.9-2.4.9-2.4s.5-1.9.5-3.8V10c0-1.9-.5-3.8-.5-3.8ZM9.8 14.6V8.9l5.5 2.9-5.5 2.8Z" />
          </svg>

          {}
          <svg className="w-4 h-4 hover:opacity-100 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
          </svg>

           {}
          <svg className="w-4 h-4 hover:opacity-100 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2V9.5c0-2 1.2-3.1 3-3.1.9 0 1.8.1 1.8.1v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12Z" />
          </svg>

          {}
          <svg className="w-4 h-4 hover:opacity-100 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.4 6c-.8.4-1.6.6-2.5.8.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.9-2.7 1.1a4.3 4.3 0 0 0-7.4 3v.7A12.2 12.2 0 0 1 3 4.8a4.3 4.3 0 0 0 1.3 5.7c-.7 0-1.4-.2-2-.5v.1a4.3 4.3 0 0 0 3.4 4.2c-.6.2-1.2.2-1.8.1a4.3 4.3 0 0 0 4 3 8.6 8.6 0 0 1-5.3 1.8c-.3 0-.7 0-1-.1a12.2 12.2 0 0 0 6.6 1.9c8 0 12.4-6.6 12.4-12.4v-.6c.9-.6 1.6-1.3 2.2-2.1Z" />
          </svg>
        </div>

        {}
        <div className="absolute bottom-2 text-[10px] text-white opacity-50">
          © 2020
        </div>
      </div>
    </footer>
  );
}

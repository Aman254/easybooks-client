export function HeroArt() {
  return (
    <svg
      viewBox="0 0 520 350"
      className="h-auto w-full max-w-[520px]"
      role="img"
      aria-label="Anime-inspired student carrying a stack of textbooks"
    >
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.4" fill="#14163a" opacity=".15" />
        </pattern>
      </defs>
      <circle
        cx="285"
        cy="174"
        r="148"
        fill="#ffd23f"
        stroke="#14163a"
        strokeWidth="3"
      />
      <circle cx="285" cy="174" r="136" fill="url(#dots)" />
      <path
        d="M44 77l34 12-22 18 38 12M430 43l-12 32 35-9M446 230l37 12-27 16"
        fill="none"
        stroke="#14163a"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g stroke="#14163a" strokeWidth="3" strokeLinejoin="round">
        <path d="M83 273l139-22 74 25-142 25z" fill="#fff" />
        <path d="M83 273v25l71 26 142-26v-22l-142 25z" fill="#2f6bff" />
        <path d="M98 241l137-22 62 24-137 24z" fill="#fff" />
        <path d="M98 241v23l62 25 137-24v-22l-137 24z" fill="#f4a44c" />
        <path d="M114 208l124-18 60 22-125 22z" fill="#fff" />
        <path d="M114 208v24l59 24 125-23v-21l-125 22z" fill="#14163a" />
        <path d="M250 311l9-101q18-43 68-44 59 3 83 49l25 96z" fill="#2f6bff" />
        <path d="M302 172l8 35 29 13 23-37-8-25z" fill="#f3c5a3" />
        <path
          d="M279 86q12-45 62-40 55 4 62 58l-13 55q-18 39-51 39-39-1-57-40z"
          fill="#f8d2b3"
        />
        <path
          d="M273 128q-22-62 28-85 55-29 91 14l20 42-25-8 7 31-24-39-15 20-5-31-33 37 5-29-30 43-9 24z"
          fill="#14163a"
        />
        <path d="M292 129q-20-11-17 12 4 19 20 17" fill="#f8d2b3" />
        <path
          d="M313 128q11-9 23 0M358 126q12-9 22 0"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="326" cy="139" rx="4" ry="8" fill="#14163a" />
        <ellipse cx="369" cy="137" rx="4" ry="8" fill="#14163a" />
        <path d="M338 165q12 10 25-2" fill="none" strokeLinecap="round" />
        <path d="M272 222l-32 38-53-12-8 23 75 23 43-43" fill="#f8d2b3" />
        <path d="M395 222l-23 40-66 13 5 24 83-13 31-45" fill="#f8d2b3" />
        <path
          d="M265 215l24-20 23 44-31 23zM375 204l24 8 30 35-35 16z"
          fill="#2f6bff"
        />
        <path d="M255 240l82-21 39 19-83 22z" fill="#fff" />
        <path d="M255 240v25l38 20 83-22v-25l-83 22z" fill="#ffd23f" />
      </g>
      <g fill="#fff" stroke="#14163a" strokeWidth="2.5">
        <path d="M96 35l7 17 18 6-18 7-7 18-7-18-18-7 18-6z" />
        <path d="M449 115l6 13 14 5-14 5-6 14-5-14-14-5 14-5z" />
      </g>
      <path
        d="M63 325h403"
        stroke="#14163a"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

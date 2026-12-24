import Link from "next/link";
import { Sparkles, User } from "lucide-react";

export interface Msg {
  role: "user" | "assistant";
  text: string;
}

const LINK = /(\/batches\/[0-9a-f]{24})/g;

// Batch links in a reply become real links to the batch page.
function renderText(text: string) {
  return text.split(LINK).map((part, i) =>
    LINK.test(part) ? (
      <Link key={i} href={part} className="font-semibold text-forest-700 underline">View batch</Link>
    ) : (
      <span key={i}>{part.replace(/\*\*/g, "")}</span>
    ),
  );
}

export default function ChatMessage({ msg, avatar }: { msg: Msg; avatar?: string }) {
  const mine = msg.role === "user";
  return (
    <div className={`flex gap-3 ${mine ? "flex-row-reverse" : ""}`}>
      {mine && avatar ? (
        // Plain img with no-referrer, like the navbar avatar, so Google and
        // ImgBB photos both load.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt=""
          referrerPolicy="no-referrer"
          className="h-9 w-9 shrink-0 rounded-full object-cover ring-2 ring-mango-400"
        />
      ) : (
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${mine ? "bg-mango-500 text-forest-900" : "bg-forest-600 text-white"}`}>
          {mine ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4 fill-current" />}
        </span>
      )}
      <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${mine ? "bg-forest-600 text-white" : "bg-white ring-1 ring-line"}`}>
        {mine ? msg.text : renderText(msg.text)}
      </div>
    </div>
  );
}

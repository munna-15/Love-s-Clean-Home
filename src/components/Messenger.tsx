import { FaFacebookMessenger } from "react-icons/fa6";
import { site } from "@/config/site.config";

export function Messenger() {
  const page = site.messengerPage;
  return (
    <a href={page ? `https://m.me/${page}` : site.cta.href} target={page ? "_blank" : undefined} rel="noopener noreferrer" aria-label="Message us on Messenger"
      className={`fixed bottom-4 right-4 lg:bottom-5 lg:right-5 z-40 grid size-12 lg:size-14 place-items-center rounded-full bg-linear-to-tr from-[#0099FF] via-[#A033FF] to-[#FF5280] text-2xl lg:text-3xl text-white shadow-lg transition hover:scale-110`}>
      <FaFacebookMessenger aria-hidden />
    </a>
  );
}

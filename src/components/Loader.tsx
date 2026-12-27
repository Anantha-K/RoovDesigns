import Mark from "@/components/Mark";
import { loaderScript } from "@/lib/loader";

/** A plain cover on arrival. If the page is slow, the logo lights up on it, pane by pane. */
export default function Loader() {
  return (
    <>
      <div className="loader" aria-hidden>
        <Mark className="loader-mark" />
      </div>
      <noscript>
        <style>{".loader{display:none}"}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
    </>
  );
}

import "./style.css";
import { initFingerReader } from "./features/finger-reader.js";
import { initNavigation } from "./features/navigation.js";
import { initSignGuide } from "./features/sign-guide.js";

// Application bootstrap: keep feature initialization explicit and in one place.
initSignGuide();
initFingerReader();
initNavigation();

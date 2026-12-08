import { afterEach } from "vitest"; // for expect!(button).toBeInTheDocument()
import { cleanup } from "@testing-library/react"; //unmounts React tree after each it(...)
import "@testing-library/jest-dom/vitest";

afterEach(() => {
  cleanup();
});

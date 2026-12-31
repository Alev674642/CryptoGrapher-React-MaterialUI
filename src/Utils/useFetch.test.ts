import { act, renderHook, waitFor } from "@testing-library/react";
import axios from "axios";
import { expect, test, vi } from "vitest";
import { useFetch } from "./useFetch";

test("échec, réessai, puis réponse tardive d'une URL abandonnée ignorée", async () => {
  let resolveSlow: (value: unknown) => void = () => {};
  const get = vi
    .spyOn(axios, "get")
    .mockRejectedValueOnce(new Error("429"))
    .mockResolvedValueOnce({ data: "a" })
    .mockReturnValueOnce(new Promise((resolve) => (resolveSlow = resolve)))
    .mockResolvedValueOnce({ data: "c" });
  const { result, rerender } = renderHook((url) => useFetch<string>([url]), {
    initialProps: "/a",
  });

  await waitFor(() => expect(result.current.error).toBe(true));
  act(() => result.current.retry());
  await waitFor(() => expect(result.current.data).toEqual(["a"]));

  rerender("/b");
  rerender("/c");
  await waitFor(() => expect(result.current.data).toEqual(["c"]));
  await act(async () => resolveSlow({ data: "b" }));
  expect(result.current.data).toEqual(["c"]);
  expect(get).toHaveBeenCalledTimes(4);
});

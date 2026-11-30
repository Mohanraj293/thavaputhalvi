import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders personal website hero in English by default and toggles to Tamil", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /LEADERSHIP FOR NATION BUILDING/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/Three Pillars of Work/i)).toBeInTheDocument();

  const tamilBtn = screen.getByRole("button", { name: "தமிழ்" });
  fireEvent.click(tamilBtn);
  expect(
    screen.getByRole("heading", { name: /தேச கட்டமைப்பிற்கான தலைமைத்துவம்/i })
  ).toBeInTheDocument();

  const enBtn = screen.getByRole("button", { name: "EN" });
  fireEvent.click(enBtn);
});

test("navigates to Publications and filters by search term", () => {
  render(<App />);
  const pubLink = screen.getAllByRole("link", { name: /^PUBLICATIONS$/i })[0];
  fireEvent.click(pubLink);

  expect(
    screen.getByRole("heading", { name: /Publications, Research & Thought Leadership/i })
  ).toBeInTheDocument();

  const searchInput = screen.getByPlaceholderText(/Search by title or keyword/i);
  fireEvent.change(searchInput, { target: { value: "LEADERSHIP BEHAVIOUR" } });

  expect(
    screen.getByText(/LEADERSHIP BEHAVIOUR OF COLLEGE PRINCIPALS IN KANYAKUMARI DISTRICT/i)
  ).toBeInTheDocument();
});

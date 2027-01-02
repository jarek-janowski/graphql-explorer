import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { randomInt } from "@/lib/random";
import { GET_CHARACTER } from "@/graphql/queries";
import { MockedProvider } from "@apollo/client/testing/react";
import RandomCharacter from "./RandomCharacter";

vi.mock("@/lib/random", () => ({
  randomInt: vi.fn(() => 1),
}));

const rick = {
  __typename: "Character",
  id: "1",
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
  gender: "Male",
  origin: {
    __typename: "Location",
    name: "test origin",
  },
  location: {
    __typename: "Location",
    name: "test location",
  },
};

const request = {
  query: GET_CHARACTER,
  variables: { id: 1, withEpisodes: false },
};

const characterMock = {
  request,
  result: {
    data: {
      character: rick,
    },
  },
  delay: 100,
};

const errorMock = {
  request,
  error: new Error("Network Down"),
};

describe("RandomCharacter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("disables the draw button when the character count is missing", () => {
    render(
      <MockedProvider mocks={[]}>
        <RandomCharacter />
      </MockedProvider>,
    );
    expect(
      screen.getByRole("button", { name: /Wylosuj postać/ }),
    ).toBeDisabled();
  });

  it("shows a random character after clicking the draw button", async () => {
    render(
      <MockedProvider mocks={[characterMock]}>
        <RandomCharacter allCharacters={826} />
      </MockedProvider>,
    );
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Wylosuj postać" }));

    expect(screen.getByText(/Losuję/)).toBeInTheDocument();
    expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Rick Sanchez/ })).toHaveAttribute(
      "href",
      "/character/1",
    );
  });

  it("draws characters from the correct range", async () => {
    render(
      <MockedProvider mocks={[characterMock]}>
        <RandomCharacter allCharacters={826} />
      </MockedProvider>,
    );
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Wylosuj postać" }));
    expect(randomInt).toHaveBeenCalledWith(1, 826);
  });

  it("shows an error message when the request fails", async () => {
    render(
      <MockedProvider mocks={[errorMock]}>
        <RandomCharacter allCharacters={826} />
      </MockedProvider>,
    );
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: "Wylosuj postać" }));
    expect(
      await screen.findByText("Nie udało się wylosować postaci."),
    ).toBeInTheDocument();
  });
});

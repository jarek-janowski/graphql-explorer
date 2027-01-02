import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MockedProvider } from "@apollo/client/testing/react";
import { GET_CHARACTERS } from "@/graphql/queries";
import CharacterList from "./CharacterList";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

const rick = {
  __typename: "Character",
  id: "1",
  name: "Rick Sanchez",
  status: "Alive",
  species: "Human",
  image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
};

const morty = {
  __typename: "Character",
  id: "2",
  name: "Morty Smith",
  status: "Alive",
  species: "Human",
  image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
};

const request = {
  query: GET_CHARACTERS,
  variables: { page: 1, filter: { name: undefined, status: undefined } },
};

const page1Mock = {
  request,
  result: {
    data: {
      characters: {
        __typename: "Characters",
        results: [rick],
        info: { __typename: "Info", pages: 2, next: 2, prev: null },
      },
    },
  },
};

const page2Mock = {
  request: {
    ...request,
    variables: {
      ...request.variables,
      page: 2,
    },
  },
  result: {
    data: {
      characters: {
        __typename: "Characters",
        results: [morty],
        info: { __typename: "Info", pages: 2, next: null, prev: 1 },
      },
    },
  },
};

const singlePageMock = {
  request,
  result: {
    data: {
      characters: {
        __typename: "Characters",
        results: [rick],
        info: { __typename: "Info", pages: 1, next: null, prev: null },
      },
    },
  },
};

const charactersEmptyMock = {
  request,
  result: {
    data: {
      characters: {
        __typename: "Characters",
        results: [],
        info: { __typename: "Info", pages: 1, next: null, prev: null },
      },
    },
  },
};

const charactersErrorMock = {
  request,
  error: new Error("Network down"),
};

describe("CharacterList", () => {
  it.each([
    { page: 1, shown: "Rick Sanchez", hidden: "Morty Smith" },
    { page: 2, shown: "Morty Smith", hidden: "Rick Sanchez" },
  ])("shows $shown on page $page", async ({ page, shown, hidden }) => {
    render(
      <MockedProvider mocks={[page1Mock, page2Mock]}>
        <CharacterList page={page} />
      </MockedProvider>,
    );

    expect(await screen.findByText(shown)).toBeInTheDocument();
    expect(screen.queryByText(hidden)).not.toBeInTheDocument();
  });

  it("shows loading first, then the characters", async () => {
    render(
      <MockedProvider mocks={[page1Mock]}>
        <CharacterList page={1} />
      </MockedProvider>,
    );

    expect(screen.getByText("Ładowanie…")).toBeInTheDocument();
    expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();
  });

  it("disables the next button on the last page", async () => {
    render(
      <MockedProvider mocks={[singlePageMock]}>
        <CharacterList page={1} />
      </MockedProvider>,
    );
    expect(await screen.findByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Następna/ })).toBeDisabled();
  });

  it("shows a message when there are no results", async () => {
    render(
      <MockedProvider mocks={[charactersEmptyMock]}>
        <CharacterList page={1} />
      </MockedProvider>,
    );
    expect(await screen.findByText("Brak wyników.")).toBeInTheDocument();
  });

  it("shows the error message when the request fails", async () => {
    render(
      <MockedProvider mocks={[charactersErrorMock]}>
        <CharacterList page={1} />
      </MockedProvider>,
    );
    expect(await screen.findByText("Błąd: Network down")).toBeInTheDocument();
  });
});

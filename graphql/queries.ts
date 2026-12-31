import { gql, type TypedDocumentNode } from "@apollo/client";

type Character = {
  id: string;
  name: string;
  status: string;
  species: string;
  image: string;
};

type Place = {
  name: string;
};

type Episode = {
  id: string;
  name: string;
  episode: string;
};

type TCharacterDetails = Character & {
  gender: string;
  origin: Place;
  location: Place;
  episode: Episode[];
};
type CharactersData = {
  characters: {
    results: Character[];
    info: {
      pages: number;
      prev: number | null;
      next: number | null;
    };
  };
};

type CharacterData = {
  character: TCharacterDetails | null;
};

export const CHARACTER_FIELDS = gql`
  fragment CharacterFields on Character {
    id
    name
    status
    species
    image
  }
`;

export const GET_CHARACTERS: TypedDocumentNode<
  CharactersData,
  { page: number }
> = gql`
  query GetCharacters($page: Int) {
    characters(page: $page) {
      results {
        ...CharacterFields
      }
      info {
        pages
        next
        prev
      }
    }
  }
  ${CHARACTER_FIELDS}
`;

export const GET_CHARACTER: TypedDocumentNode<CharacterData, { id: string }> =
  gql`
    query GetCharacter($id: ID!) {
      character(id: $id) {
        ...CharacterFields
        gender
        origin {
          name
        }
        location {
          name
        }
        episode {
          id
          name
          episode
        }
      }
    }
    ${CHARACTER_FIELDS}
  `;

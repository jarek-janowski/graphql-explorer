import { gql, TypedDocumentNode } from "@apollo/client";

type Character = {
  id: string | number;
  name: string;
  status: string;
  species: string;
  image: string;
};
type Data = {
  characters: {
    results: Character[];
    info: {
      pages: number;
      prev: number | null;
      next: number | null;
    };
  };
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

export const GET_CHARACTERS: TypedDocumentNode<Data, { page: number }> = gql`
  query GetCharacter($page: Int) {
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

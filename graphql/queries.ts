import { graphql } from "@/gql";

export const CHARACTER_FIELDS = graphql(`
  fragment CharacterFields on Character {
    id
    name
    status
    species
    image
  }
`);

export const GET_CHARACTERS = graphql(`
  query GetCharacters($page: Int, $filter: FilterCharacter) {
    characters(page: $page, filter: $filter) {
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
`);

export const GET_CHARACTER = graphql(`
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
`);

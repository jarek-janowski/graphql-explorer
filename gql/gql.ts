/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment CharacterFields on Character {\n    id\n    name\n    status\n    species\n    image\n  }\n": typeof types.CharacterFieldsFragmentDoc,
    "\n  query GetCharacters($page: Int, $filter: FilterCharacter) {\n    characters(page: $page, filter: $filter) {\n      results {\n        ...CharacterFields\n      }\n      info {\n        pages\n        next\n        prev\n      }\n    }\n  }\n": typeof types.GetCharactersDocument,
    "\n  query GetCharacter($id: ID!, $withEpisodes: Boolean!) {\n    character(id: $id) {\n      ...CharacterFields\n      gender\n      origin {\n        name\n      }\n      location {\n        name\n      }\n      episode @include(if: $withEpisodes) {\n        id\n        name\n        episode\n      }\n    }\n  }\n": typeof types.GetCharacterDocument,
    "\n  query GetStats {\n    allCharacters: characters {\n      info {\n        count\n      }\n    }\n    alive: characters(filter: { status: \"alive\" }) {\n      info {\n        count\n      }\n    }\n    dead: characters(filter: { status: \"dead\" }) {\n      info {\n        count\n      }\n    }\n    episodes {\n      info {\n        count\n      }\n    }\n    locations {\n      info {\n        count\n      }\n    }\n  }\n": typeof types.GetStatsDocument,
};
const documents: Documents = {
    "\n  fragment CharacterFields on Character {\n    id\n    name\n    status\n    species\n    image\n  }\n": types.CharacterFieldsFragmentDoc,
    "\n  query GetCharacters($page: Int, $filter: FilterCharacter) {\n    characters(page: $page, filter: $filter) {\n      results {\n        ...CharacterFields\n      }\n      info {\n        pages\n        next\n        prev\n      }\n    }\n  }\n": types.GetCharactersDocument,
    "\n  query GetCharacter($id: ID!, $withEpisodes: Boolean!) {\n    character(id: $id) {\n      ...CharacterFields\n      gender\n      origin {\n        name\n      }\n      location {\n        name\n      }\n      episode @include(if: $withEpisodes) {\n        id\n        name\n        episode\n      }\n    }\n  }\n": types.GetCharacterDocument,
    "\n  query GetStats {\n    allCharacters: characters {\n      info {\n        count\n      }\n    }\n    alive: characters(filter: { status: \"alive\" }) {\n      info {\n        count\n      }\n    }\n    dead: characters(filter: { status: \"dead\" }) {\n      info {\n        count\n      }\n    }\n    episodes {\n      info {\n        count\n      }\n    }\n    locations {\n      info {\n        count\n      }\n    }\n  }\n": types.GetStatsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment CharacterFields on Character {\n    id\n    name\n    status\n    species\n    image\n  }\n"): (typeof documents)["\n  fragment CharacterFields on Character {\n    id\n    name\n    status\n    species\n    image\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCharacters($page: Int, $filter: FilterCharacter) {\n    characters(page: $page, filter: $filter) {\n      results {\n        ...CharacterFields\n      }\n      info {\n        pages\n        next\n        prev\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCharacters($page: Int, $filter: FilterCharacter) {\n    characters(page: $page, filter: $filter) {\n      results {\n        ...CharacterFields\n      }\n      info {\n        pages\n        next\n        prev\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetCharacter($id: ID!, $withEpisodes: Boolean!) {\n    character(id: $id) {\n      ...CharacterFields\n      gender\n      origin {\n        name\n      }\n      location {\n        name\n      }\n      episode @include(if: $withEpisodes) {\n        id\n        name\n        episode\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetCharacter($id: ID!, $withEpisodes: Boolean!) {\n    character(id: $id) {\n      ...CharacterFields\n      gender\n      origin {\n        name\n      }\n      location {\n        name\n      }\n      episode @include(if: $withEpisodes) {\n        id\n        name\n        episode\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetStats {\n    allCharacters: characters {\n      info {\n        count\n      }\n    }\n    alive: characters(filter: { status: \"alive\" }) {\n      info {\n        count\n      }\n    }\n    dead: characters(filter: { status: \"dead\" }) {\n      info {\n        count\n      }\n    }\n    episodes {\n      info {\n        count\n      }\n    }\n    locations {\n      info {\n        count\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetStats {\n    allCharacters: characters {\n      info {\n        count\n      }\n    }\n    alive: characters(filter: { status: \"alive\" }) {\n      info {\n        count\n      }\n    }\n    dead: characters(filter: { status: \"dead\" }) {\n      info {\n        count\n      }\n    }\n    episodes {\n      info {\n        count\n      }\n    }\n    locations {\n      info {\n        count\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;
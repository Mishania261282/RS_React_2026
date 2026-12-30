import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const DEFAULT_CACHE_TTL_SECONDS = 60;

function resolveCacheTtlSeconds(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_CACHE_TTL_SECONDS;
  }
  const parsed = Number(rawValue);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : DEFAULT_CACHE_TTL_SECONDS;
}

const cacheTtlSeconds = resolveCacheTtlSeconds(import.meta.env.VITE_CACHE_TTL_SECONDS);

export interface GitHubOwner {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  owner: GitHubOwner;
}

export interface GitHubSearchRepositoriesResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export interface SearchRepositoriesArgs {
  query: string;
  page?: number;
  perPage?: number;
}

export interface GetRepositoryArgs {
  owner: string;
  repo: string;
}

export const githubApi = createApi({
  reducerPath: 'githubApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.github.com/',
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  }),
  tagTypes: ['Repos', 'Repo'],
  keepUnusedDataFor: cacheTtlSeconds,
  endpoints: (build) => ({
    searchRepositories: build.query<GitHubSearchRepositoriesResponse, SearchRepositoriesArgs>({
      query: ({ query, page = 1, perPage = 10 }) => ({
        url: 'search/repositories',
        params: { q: query, page, per_page: perPage },
      }),
      providesTags: ['Repos'],
    }),
    getRepository: build.query<GitHubRepository, GetRepositoryArgs>({
      query: ({ owner, repo }) => `repos/${owner}/${repo}`,
      providesTags: ['Repo'],
    }),
  }),
});

export const { useSearchRepositoriesQuery, useGetRepositoryQuery } = githubApi;

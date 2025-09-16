import { gql } from '@apollo/client'

// User queries
export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      email
      name
      avatar
      roles
      createdAt
      updatedAt
    }
  }
`

export const GET_USERS = gql`
  query GetUsers($page: Int, $limit: Int, $search: String) {
    users(page: $page, limit: $limit, search: $search) {
      data {
        id
        email
        name
        avatar
        roles
        createdAt
      }
      pagination {
        page
        limit
        total
        totalPages
        hasNext
        hasPrevious
      }
    }
  }
`

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    me {
      id
      email
      name
      avatar
      roles
      settings {
        theme
        language
        notifications
      }
      createdAt
      updatedAt
    }
  }
`

// Example subscription
export const USER_UPDATED = gql`
  subscription UserUpdated($userId: ID!) {
    userUpdated(userId: $userId) {
      id
      email
      name
      avatar
      updatedAt
    }
  }
`

const {gql} = require("apollo-server")

const typeDefs = gql`

    type User {
        id: ID!,
        name: String!,
        username: String!,
        age: Int!,
        nationality: Nationality!
        friends: [User]
        favoriteMovies: [Movie]
    }

    type Movie {
        id: ID!
        name: String!
        yearOfPublication: Int!
        isInTheaters: Boolean
    }

    type Query {
        users: [User!]!
        user(id: ID!): User!
        movies: [Movie!]!
        movie(id: ID!): Movie
        eachMovie(name: String!): Movie

    }

    input CreateUserInput {
        name: String!,
        username: String!,
        age: Int!,
        nationality: Nationality = BRAZIL
    }

    input UpdateUsernameAge {
        id: ID!
        newUsername: String!
        age: Int
    }

    type Mutation {
        createUser(input: CreateUserInput!): User
        updateUser(input: UpdateUsernameAge!): User
        deleteUser(id: ID!): User
    }

    enum Nationality {
        CANADA
        BRAZIL
        GERMANY
        INDIA
        CHILE
    }

`
module.exports = {typeDefs}
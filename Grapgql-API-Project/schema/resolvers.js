const {UserList, MovieList} = require("../FakeData.js")
const _ = require("lodash")

const resolvers = {
    Query: {
        users: () => {
            return UserList
        },

        user: (parent, args) => {
            const id = args.id
            const user = _.find(UserList, {id: Number(id)})
            return user
        },

        movies: () => {
            return MovieList
        },

        movie: (parent, args) => {
            const id = args.id
            const movie = _.find(MovieList, {id: Number(id)})
            return movie
        },

        eachMovie: (parent, args) => {
            const name = args.name
            // console.log(name)
            const movie = _.find(MovieList, {name: name})
            // console.log(movie)
            return movie
        }

        
    },

    Mutation: {
        createUser: (parent, args) => {
            const user = args.input
            const lastId = UserList[UserList.length-1].id
            user.id = lastId + 1
            UserList.push(user)
            return user
        },

        updateUser: (parent, args) => {
            const {id, newUsername, age} = args.input
            console.log(id)

            let updatedUser;

            UserList.forEach((user) => {
                if (user.id === Number(id)){
                    user.username = newUsername
                    user.age = age
                    updatedUser = user
                }

            })

            return updatedUser
        },

        deleteUser: (parent, args) => {
            const id = args.id
            console.log(id)
            const u = _.remove(UserList, (user) => user.id === Number(id))
            // console.log(u)
            return u[0]
        }
    },

    User: {
            favoriteMovies: () => {
                return _.filter(MovieList, (movie) => movie.yearOfPublication <= 2010 && movie.yearOfPublication >=2005)
            }
        }
}

module.exports = {resolvers}
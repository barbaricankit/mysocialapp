import type { Person } from 'types/user'

export const makePerson = (_id: string, username: string, fullname: string): Person => ({ _id, username, fullname })

// Ankit (u1, see loggedInState) and the people around him.
export const ankit = makePerson('u1', 'ankit', 'Ankit Singhania')
export const bob = makePerson('u2', 'bob', 'Bob Jones')
export const carol = makePerson('u3', 'carol', 'Carol White')
export const dan = makePerson('u4', 'dan', 'Dan Brown')
export const erin = makePerson('u5', 'erin', 'Erin Gray')
export const frank = makePerson('u6', 'frank', 'Frank Hill')
export const virat = makePerson('u10', 'vk18', 'Virat')
export const fanClub = makePerson('u11', 'virat_fanclub', 'Virat Fan Club')
export const viratKohli = makePerson('u12', 'virat', 'Virat Kohli')

// The server's answers (Phase 8 Q1). `success: false` comes back with HTTP 200.
export const searchResponse = (users: Person[]) => ({ data: { success: true, users } })
export const suggestionsResponse = (usersToFollow: Person[]) => ({ data: { success: true, usersToFollow } })
export const followersResponse = (user: Person, followers: Person[]) => ({ data: { success: true, followers, user } })
export const followingResponse = (user: Person, following: Person[]) => ({ data: { success: true, following, user } })
export const noSuchUser = { data: { success: false, message: 'Incorrect username' } }

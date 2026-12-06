import { makeStore } from 'app/store'
import { userClickedLogOut } from 'features/old/auth/authSlice'
import { http } from 'lib/http'
import { loggedInState } from 'test/loggedInState'
import { hoursAgo, makeNotification, notificationResponse } from 'test/makeNotification'
import { fetchNotifications } from './notificationsSlice'

const auth = { headers: { Authorization: 'Bearer t0k3n' } }
const serverDown = { isAxiosError: true, response: { status: 500, data: { message: 'Server down' } } }
const older = makeNotification({ _id: 'n-old', created_at: hoursAgo(5) })
const newer = makeNotification({ _id: 'n-new', created_at: hoursAgo(1) })

let get: jest.SpyInstance
beforeEach(() => {
  get = jest.spyOn(http, 'get')
})
afterEach(() => jest.restoreAllMocks())

const loadedStore = () =>
  makeStore({
    ...loggedInState(),
    notifications: { ...makeStore().getState().notifications, status: 'success', notifications: [newer] },
  })

describe('notifications slice: fetchNotifications (T39.1)', () => {
  test('requests /notification with the auth header, and is loading meanwhile', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = makeStore(loggedInState())

    store.dispatch(fetchNotifications())

    expect(get).toHaveBeenCalledWith('/notification', auth)
    expect(store.getState().notifications).toMatchObject({ status: 'loading', notifications: [] })
  })

  test('stores the list newest first by created_at', async () => {
    get.mockResolvedValue(notificationResponse([older, newer]))
    const store = makeStore(loggedInState())

    await store.dispatch(fetchNotifications())

    expect(store.getState().notifications).toMatchObject({ status: 'success', notifications: [newer, older] })
  })

  test('null from the server is an empty list', async () => {
    get.mockResolvedValue(notificationResponse(null))
    const store = makeStore(loggedInState())

    await store.dispatch(fetchNotifications())

    expect(store.getState().notifications).toMatchObject({ status: 'success', notifications: [] })
  })

  test.each([
    ['the server answers success: false', () => get.mockResolvedValue({ data: { success: false } })],
    ['the request fails', () => get.mockRejectedValue(serverDown)],
  ])('is an error when %s', async (_, arrange) => {
    arrange()
    const store = makeStore(loggedInState())

    await store.dispatch(fetchNotifications())

    expect(store.getState().notifications.status).toBe('error')
    expect(store.getState().notifications.error).not.toBe('')
  })
})

describe('notifications slice: quiet refresh (T39.2)', () => {
  test('refetching with a stored list keeps it shown (stays success)', () => {
    get.mockReturnValue(new Promise(() => {}))
    const store = loadedStore()

    store.dispatch(fetchNotifications())

    expect(store.getState().notifications).toMatchObject({ status: 'success', notifications: [newer] })
  })

  test('a failed refresh keeps the list, with no error', async () => {
    get.mockRejectedValue(serverDown)
    const store = loadedStore()

    await store.dispatch(fetchNotifications())

    expect(store.getState().notifications).toMatchObject({ status: 'success', notifications: [newer], error: '' })
  })
})

describe('notifications slice: log out (T39.3)', () => {
  test('userClickedLogOut resets it to the initial state', () => {
    const store = loadedStore()

    store.dispatch(userClickedLogOut())

    expect(store.getState().notifications).toEqual(makeStore().getState().notifications)
  })
})

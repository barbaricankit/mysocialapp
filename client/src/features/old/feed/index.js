import { Comments, Likes, Retweets, Bookmark } from '../utils/buttons'
import { Box, Text } from '@chakra-ui/layout'
import Feeds from './Feeds'
import { useTheme } from '../index'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Error, Loader } from '../index'
import { Post } from '../utils/index'
import { fetchFeeds } from './feedSlice'

export {
  Comments,
  Likes,
  Retweets,
  Bookmark,
  Feeds,
  Box,
  Text,
  useTheme,
  useDispatch,
  useSelector,
  useEffect,
  Error,
  Loader,
  Post,
  fetchFeeds,
}

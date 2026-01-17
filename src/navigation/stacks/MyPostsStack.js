import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MyPostsScreen from '../../screens/posts/MyPostsScreen';
import CreateEditPostScreen from '../../screens/posts/CreateEditPostScreen';
import PostDetailScreen from '../../screens/posts/PostDetailScreen';

const Stack = createNativeStackNavigator();

export default function MyPostsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MyPosts" component={MyPostsScreen} options={{ title: 'My Posts' }} />
      <Stack.Screen name="CreatePost" component={CreateEditPostScreen} options={{ title: 'Create Post' }} />
      <Stack.Screen name="EditPost" component={CreateEditPostScreen} options={{ title: 'Edit Post' }} />
      <Stack.Screen name="PostDetail" component={PostDetailScreen} options={{ title: 'Post' }} />
    </Stack.Navigator>
  );
}

export type TPost = {
  id: string;
  authorId?: string;
  author: {
    id: string;
    username: string;
  };
  title: string;
  description?: string;
  image?: string;
  createdAt: string;
};

export type CreatePostDto = {
  title: string;
  description?: string;
  image?: File;
};

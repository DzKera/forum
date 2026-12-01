export type TComment = {
   id: string;
  text: string;
  authorId: string;
  postId: string;
  createdAt: string;
  author: {
    id: string;
    username: string;
  };
};

export type CreateCommentDto = {
  text: string;
};

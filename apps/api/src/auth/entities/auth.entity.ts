import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 40, unique: true })
  username!: string;

  @Column({ type: 'varchar', select: false })
  passwordHash!: string;
}

export type PublicUser = Pick<User, 'id' | 'username'>;

export const publicUser = (user: User): PublicUser => ({
  id: user.id,
  username: user.username,
});

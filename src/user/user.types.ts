export interface UserType {
    username: string;
    password: string
}
type LoginResponse = { message: string; status: 'authorized' | 'unauthorized' };

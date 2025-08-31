import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Course } from '../session/session.entity'; // Assuming Course entity is in the same directory

@Entity()
export class Participant {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    prename: string;

    @Column()
    name: string;

    @Column()
    email: string;

    /**
     * @ManyToOne decorator creates a many-to-one relationship.
     * Many Participants can belong to one Course.
     * The first argument () => Course specifies the target entity.
     * The second argument (course => course.participants) specifies the inverse side of the relationship.
     * Note: A 'participants' property would need to be added to the Course entity to complete the bi-directional relationship.
     */
    @ManyToOne(() => Course, course => course.participants)
    @JoinColumn({ name: 'courseId' })
    course: Course;

    @Column()
    courseId: number;
}
export interface IRegister {
    id: number;
    prename: string;
    name: string;
    email: string;
}
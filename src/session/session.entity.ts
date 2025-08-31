import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Participant } from '../participants/participants.entity'; 

/**
 * TypeORM model for a Course.
 * This model has a One-to-Many relationship with the Participant entity.
 */
@Entity()
export class Course {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    kursname: string;

    @Column()
    lehrer: number;

    @Column()
    datum: Date;

    @Column()
    uhrzeit: string;

    @Column()
    beschreibung: string;

    @CreateDateColumn()
    createdAt: Date;

    /**
     * @OneToMany decorator creates a one-to-many relationship.
     * One Course can have many Participants.
     * The first argument () => Participant specifies the target entity.
     * The second argument (participant => participant.course) specifies the inverse side of the relationship,
     * which is the property on the Participant entity that holds the Course object.
     */
    @OneToMany(() => Participant, participant => participant.course)
    participants: Participant[];
}

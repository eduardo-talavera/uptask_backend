import type { Request, Response } from 'express'
import Task from '../models/Task'


export class TaskController {
    
    static createTask = async (req: Request, res: Response) => {
        try {
            const task = new Task({
                ...req.body,
                project: req.project.id
            })
            req.project.tasks.push(task)

            await Promise.allSettled([task.save(), req.project.save()])

            res.send('Tarea creada exitosamente')
            
        } catch (error) {
            res.status(500).send('Error al crear la tarea')
        }
    }


    static getTasksByProjectId = async (req: Request, res: Response) => {
        try {
            const tasks = await Task.find({ project: req.project.id }).populate('project')
            res.json(tasks)
        } catch (error) {
            res.status(500).send('Error al obtener las tareas')   
        }
    }


    static getTaskById = async (req: Request, res: Response) => {
        try {
            res.json(req.task)
        } catch (error) {
            res.status(500).send('Error al obtener la tarea')
        }
    }

    static updateTask = async (req: Request, res: Response) => {
        try {
            req.task.name = req.body.name
            req.task.description = req.body.description
            await req.task.save()

            res.send('Tarea actualizada exitosamente')

        } catch (error) {
            res.status(500).send('Error al actualizar la tarea')
        }
    }

    static deleteTask = async (req: Request, res: Response) => {
        try {

            req.project.tasks = req.project.tasks.filter(t => t.toString() !== req.task.id.toString())

            await Promise.allSettled([req.task.deleteOne(), req.project.save()])

            res.send('Tarea eliminada exitosamente')

        } catch (error) {
            res.status(500).send('Error al actualizar la tarea')
        }
    }

    
    static updateStatus = async (req: Request, res: Response) => {
        try {
            const { status } = req.body
            req.task.status = status
            await req.task.save()

            res.send('Status de la tarea actualizado exitosamente')

        } catch (error) {
            res.status(500).send('Error al actualizar el status de la tarea')
        }
    }
}
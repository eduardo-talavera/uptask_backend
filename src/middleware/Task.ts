import type { NextFunction, Request, Response } from 'express'
import Task, { ITask } from '../models/Task'

declare global {
    namespace Express {
        interface Request {
            task: ITask
        }
    }
}

export async function taskExists(req: Request, res: Response, next: NextFunction) {

    try {
        const { taskId } = req.params
        const task = await Task.findById(taskId)

        if (!task) {
            const error = new Error('Tarea no encontrada')
            res.status(404).json({ error: error.message })
            return
        }

        req.task = task
        next()
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: 'Error del servidor' })
        
    }
}

export function taskBelongsToProject(req: Request, res: Response, next: NextFunction) {
    if (req.task.project.toString() !== req.project.id) {
        const error = new Error('Accion no valida')
        res.status(400).json({ error: error.message })
        return
    }
    next()
}
export class CustomError extends Error {
    constructor(msg, statusCode) {
        super(msg)
        this.name = `CustomError`
        this.statusCode = statusCode || 500

    }
}

export class NotFoundError extends CustomError {
    constructor(msg) {
        super(msg, 404)
        this.name = `NotFoundError`
    }

}
export class ValidationError extends CustomError {
    constructor(msg) {
        super(msg, 400)
        this.name = `ValidationError`
    }

}
export const globalError = (err, req, res, next) => {
    console.log('error ',err)
    res.status(err.statusCode || 500).json({
        error: {
            name: err.name,
            message: err.message
        }
    })

}

export const controllerHandler = async (fn) => {

}


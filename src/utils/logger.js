import morgan from "morgan";
import winston from "winston"
import moment from "moment-timezone"

const customLogFormat = winston.format.printf(({ level, message }) => {
    const timestamp = moment.tz("asia/kolkata").format("YYYY-MM-DD HH:mm:ss")
    return `[${timestamp}] ${level.toUpperCase()} - ${message}`;
})



export const logger = winston.createLogger({
    level: "info",
    format: customLogFormat,
    transports: [
        new winston.transports.File({ filename: "logs/combined.log" }),
        // new winston.transports.File({ filename: "logs/errors.log", level: "error" }) ,
        new winston.transports.Console()
    ]
})

// ✅ Define custom token BEFORE using it
morgan.token("remote-ip", (req) => {
    return req.ip || req.connection.remoteAddress || "-";
});

const morganFormat = ":remote-ip :method :url :status - :response-time ms";

export const logPipe = {
    stream: {
        write: msg => {
            console.log('log ',msg)
            const parts = msg.trim().split(" ");
            const status = parseInt(parts[3], 10); // status is the 4th item

            if (status >= 500) {
                logger.error(msg.trim());
            } else if (status >= 400) {
                logger.warn(msg.trim());
            } else {
                logger.info(msg.trim());
            }
        }
    }
}

export const morganLogger = morgan(morganFormat, logPipe)
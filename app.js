var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var connectDB = require('./config/db');



var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var tasksRouter = require('./routes/tasks');
var goalsRouter = require('./routes/goals');

var app = express();
app.use(cors({
  origin: '*', // Permitir todos los orígenes
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.options('*', cors());

async function initializeDatabase() {
    try {
        await connectDB();
        console.log("MongoDB conectado exitosamente");
    } catch (error) {
        console.error("Error inicializando base de datos:", error);
        process.exit(1);
    }
}

initializeDatabase();

// view engine setup


app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// MIDDLEWARE DE SEGURIDAD
// Esto verifica que el Frontend envíe el código secreto '123456'
app.use((req, res, next) => {
 if (req.method === 'OPTIONS') {
    return next();
  }

  // Ahora sí, verifica el token
  if (req.headers.authorization && req.headers.authorization === '123456') {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

// Rutas
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/tasks', tasksRouter);
app.use('/goals',goalsRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json({ error: err.message });
});

module.exports = { app, initializeDatabase }; // bin/wwww encuentra tano app (la isntancias de express) como initializeDatabase función para mongodb
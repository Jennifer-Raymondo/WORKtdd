const request = require('supertest');
const app = require('../app');

describe('GET /todos', () => {
    test('initially returns empty list', async () => {
        const res = await request(app).get('/todos');
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
});


describe('post /todos', () => {
    test('create a new todo item', async () => {
        const res = await request(app)
            .post('/todos')
            .send({ text: 'Buy milk' });

        expect(res.status).toBe(201)
        expect(res.body.text).toBe('Buy milk')
        expect(res.body.completed).toBe(false)
    })
})

//2
describe('PATCH /todos/:id', () => {
    test('mark an item as completed', async () => {
        const todo = await request(app)
            .post('/todos')
            .send({ text: 'Buy coffe' });

        const id = todo.body.id
        const res = await request(app).patch(`/todos/${id}`)
        expect(res.status).toBe(200);
        expect(res.body.completed).toBe(true);
    })
});



//3


test('requsting an objest that doesnot exist throws 404',
    async () => {
        let id = 900223
        const res = await request(app).patch(`/todo/${id}`)
        expect(res.status).toBe(404)
    }
    
);


describe('Delete /todos/:id', () => {
    test('delete a todo item by id', async () => {
        //first create a tod
        const created = await request(app)
        .post('/todos')
        .send({ text: 'Buy bread'});

        const id = created.body.id;

        //now delete it
const res = await request(app).delete(`/todos/${id}`);

expect(res.status).toBe(200);
expect(res.body.message).toBe('Todo deleted');

//verify it was removed
const all = await request(app).get('/todos')
expect(all.body.some(t => t.id === id)).toBe(false);

    });
});
const express =require('express');
const {OrderController,getOrders,completedOrder,deleteOrder} =require('../Controller/OrderController');
const Route =express.Router();
Route.post('/order/saveing', OrderController);
Route.get('/orders/geting', getOrders);
Route.patch('/orders/:id/complete', completedOrder);
Route.delete('/orders/:id/delete', deleteOrder);

module.exports = Route;
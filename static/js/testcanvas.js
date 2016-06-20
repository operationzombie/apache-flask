var canvas = document.getElementById('canvas');
var context = canvas.getContext('2d');
var radius = 15;
var nodes = [];
var isMouseDown = false;
var draggedNode;
var mousePos = {"x":0, "y":0};
var flowerImg = new Image();
flowerImg.src = "../static/images/flower.png";
flowerImg.width = radius*2;
flowerImg.height = radius*2;

canvas.width = 400;
canvas.height = 300;

function createNode(id, x, y, rad){
	nodes.push({"id":id, "x":x, "y":y, "rad":rad, "imgOnHover":flowerImg})
}

function drawNodes(){
	context.clearRect(0, 0, canvas.width, canvas.height);
	for(i = 0; i < nodes.length; i++){
		var node = nodes[i];
		if(isIn(mousePos.x, mousePos.y, node)){
			context.drawImage(node.imgOnHover, node.x-node.rad, node.y-node.rad);
		}else{
			context.beginPath();
			context.arc(node.x, node.y, node.rad, 0, Math.PI*2);
			context.fill();
		}
	}
}

function isIn(x, y, n){
	if(x > n.x-n.rad && x < n.x+n.rad &&
		y > n.y-n.rad && y < n.y+n.rad){
		return true;
	}
	return false;
}

function isInANode(x, y){
	for(i = 0; i < nodes.length; i++){
		if(isIn(x, y, nodes[i])){
			return nodes[i];
		}
	}
	return null;
}

var mouseDown = function(e){
	draggedNode = isInANode(e.offsetX, e.offsetY);
	if (draggedNode == null){
		createNode("000", e.offsetX, e.offsetY, radius);
		console.log("MDOWN");
		console.log("NODES SIZE : " + nodes.length);
		drawNodes();
	}
}

var mouseUp = function(e){
	draggedNode = null;
}

var mouseMove = function(e){
	if(draggedNode!=null){
		draggedNode.x = e.offsetX;
		draggedNode.y = e.offsetY;
		drawNodes();
	}
	mousePos.x = e.offsetX;
	mousePos.y = e.offsetY;
	drawNodes();
}

canvas.addEventListener('mousedown', mouseDown);
canvas.addEventListener('mousemove', mouseMove);
canvas.addEventListener('mouseup', mouseUp);
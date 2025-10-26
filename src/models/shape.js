class RectangleShape {
        constructor({color, width, height, x, y}){
            this.color = color;
            this.width = width;
            this.height = height;
            this.position = {x, y};
        }

        get() {
            return {
                color: this.color,
                width: this.width,
                height: this.height,
                position: this.position
            }
        }

        set({
            color = null,
            width = null,
            height = null,
            x = null,
            y = null
        }) {
            if (color) this.color = color;
            if (width) this.width = width;
            if (height) this.height = height;
            if (x) this.position.x = x;
            if (y) this.position.y = y;
        }
    }
export { RectangleShape }
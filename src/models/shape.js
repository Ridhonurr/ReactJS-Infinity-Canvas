class RectangleShape {
        constructor(){
            this.color = "red";
            this.width = 100;
            this.height = 100;
            this.position = {
                x: 0,
                y: 0
            };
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
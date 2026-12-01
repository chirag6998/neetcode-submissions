class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const posTimeMap = new Map();
        const posSpeedMap = new Map();
        for (let i = 0; i < position.length; i++) {
            posSpeedMap.set(position[i], speed[i]);
            const time = (target - position[i])/speed[i];
            posTimeMap.set(position[i], time);
        }
        const sortPosition = position.sort((a,b) => b-a);
        let stack = [];
        let fleet = 0;
        for (let i = 0; i < sortPosition.length; i++) {
            const time = posTimeMap.get(sortPosition[i]);
            if (stack.length == 0) {
                stack.push(time);
                fleet++;
            } else {
                if (time > stack[stack.length - 1]) {
                    stack.push(time);
                    fleet++;
                }
            }
        }
        return fleet;
    }
}

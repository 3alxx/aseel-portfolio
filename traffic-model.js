/* Browser visualization of the report FSM, using testbench timings 5/2/1. */
class TrafficModel {
 constructor(){this.reset();this.emergency=false;}
 reset(){this.state=0;this.timer=0;this.cycles=0;}
 tick(){const durations=[1,5,2,1,5,2,1];let next=this.emergency?0:this.state===0?1:this.timer>=durations[this.state]-1?(this.state===6?1:this.state+1):this.state;this.timer=next===this.state?this.timer+1:0;this.state=next;this.cycles++;return this.outputs();}
 outputs(){return {ns:this.state===1?'green':this.state===2?'yellow':'red',ew:this.state===4?'green':this.state===5?'yellow':'red'};}
}
if(typeof module!=='undefined')module.exports=TrafficModel;

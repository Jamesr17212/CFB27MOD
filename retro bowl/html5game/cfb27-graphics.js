// CFB27 experimental add-on. Load after the original engine.
(function(){
const originalScore=gml_Script_s_draw_scoreboard;
gml_Script_s_draw_scoreboard=function(_inst,_other){

if (gml_Script_s_is_co_mode(_inst,_other) && !yyGetBool(yyInst(_inst,_other,YYASSET_REF(0x00000062)).gmlgamepractice) && !yyGetBool(global.gmldebug_aa_hide_ui)) {
 try {
 var w=Number(display_get_gui_width()), h=Number(display_get_gui_height()), bw=Math.min(260,w-12), x=(w-bw)/2,y=h-34,a=bw*.345,m=bw-2*a;
 var colors=[ds_map_find_value(_inst.gmlteam[0], "colshirt"),ds_map_find_value(_inst.gmlteam[1], "colshirt")].map(c=>typeof c==="number"?c:0x444444);
 draw_set_alpha(1);draw_set_font(global.gmlfnt_small_flex);draw_set_halign(1);draw_set_valign(1);draw_set_colour(16777215);
 for(var i=0;i<2;i++){var px=i?x+a+m:x,c=colors[i];draw_rectangle_colour(px,y,px+a,y+32,c,c,0,0,0);gml_Script_draw_hd_text(_inst,_other,px+a/2,y+6,String(ds_map_find_value(_inst.gmlteam[i], "tla")));gml_Script_draw_hd_text_transformed_color(_inst,_other,px+a/2,y+20,String(_inst.gmlteam_score[i]),2,2,0,16777215,16777215,16777215,16777215,1);}
 draw_rectangle_colour(x+a,y,x+a+m,y+32,0,0,0,0,0);
 var down=Number(_inst.gmldown);var label=down>=1&&down<=4?gml_Script_s_get_string_downand(_inst,_other):'';
 gml_Script_draw_hd_text(_inst,_other,x+a+m/2,y+8,label);
 gml_Script_draw_hd_text(_inst,_other,x+a+m/2,y+23,'Q'+_inst.gmlquarter+' | '+gml_Script_s_get_string_time(_inst,_other,_inst.gmlminutes,_inst.gmlseconds));
 draw_set_halign(0);draw_set_valign(0);draw_set_colour(16777215);return true;
 }catch(cfErr){if(!window.cfbScoreError){window.cfbScoreError=true;console.warn(cfErr);}}
}

return originalScore.apply(this,arguments);
};
const originalField=gml_Script_s_obj_controller_draw_begin;
gml_Script_s_obj_controller_draw_begin=function(_inst,_other){
const result=originalField.apply(this,arguments);

if (gml_Script_s_is_co_mode(_inst,_other) && _inst.gmlteam && _inst.gmlfield_type !== 5 && _inst.gmlfield_type !== 6 && _inst.gmlfield_type !== 7) {
 try {
  var cfName=String(ds_map_find_value(_inst.gmlteam[1], "name")).toUpperCase();
  var cfNick=({'OHIO STATE':'BUCKEYES','OHIO S.':'BUCKEYES','MICHIGAN':'WOLVERINES','BOWLING GREEN':'FALCONS','BOWLING G.':'FALCONS','TENNESSEE':'VOLUNTEERS','CLEMSON':'TIGERS','OREGON':'DUCKS','ALABAMA':'CRIMSON TIDE'})[cfName] || cfName;
  draw_set_font(global.gmlfnt_flex); draw_set_halign(1); draw_set_valign(1); draw_set_alpha(1);
  for(var cfI=0;cfI<2;cfI++){
   var cfT=cfI?cfNick:cfName, cfX=cfI?2401:199, cfA=cfI?270:90;
   var cfW=Math.max(1,Number(gml_Script_string_hd_width(_inst,_other,cfT))), cfS=300/cfW;
   for(var cfD of [[-2,0],[2,0],[0,-2],[0,2]]) gml_Script_draw_hd_text_transformed_color(_inst,_other,cfX+cfD[0],301+cfD[1],cfT,cfS,7,cfA,10526880,10526880,10526880,10526880,1);
   gml_Script_draw_hd_text_transformed_color(_inst,_other,cfX,301,cfT,cfS,7,cfA,16777215,16777215,16777215,16777215,1);
  }
  draw_set_halign(0);draw_set_valign(0);draw_set_colour(16777215);
 } catch(cfErr) { if(!window.cfbFieldError){window.cfbFieldError=true;console.warn(cfErr);} }
}

return result;
};
setInterval(function(){try{audio_master_gain(0);}catch(e){}},500);
})();

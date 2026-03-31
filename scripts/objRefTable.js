const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Tilemap,
		C3.Behaviors.solid,
		C3.Behaviors.Pathfinding,
		C3.Behaviors.Turret,
		C3.Behaviors.Bullet,
		C3.Plugins.Touch,
		C3.Plugins.Text,
		C3.Plugins.Touch.Cnds.IsInTouch,
		C3.Behaviors.Pathfinding.Acts.FindPath,
		C3.Plugins.Touch.Exps.X,
		C3.Plugins.Touch.Exps.Y,
		C3.Behaviors.Pathfinding.Cnds.OnPathFound,
		C3.Behaviors.Pathfinding.Acts.StartMoving,
		C3.Plugins.System.Cnds.Every,
		C3.Plugins.Sprite.Acts.Spawn,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Behaviors.Turret.Acts.AddTarget,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Behaviors.Turret.Cnds.OnShoot,
		C3.Plugins.Sprite.Cnds.IsOverlapping,
		C3.Plugins.Sprite.Acts.SetPosToObject,
		C3.Plugins.Text.Acts.SetText
	];
};
self.C3_JsPropNameTable = [
	{Спрайт: 0},
	{ТвердеТіло: 0},
	{Стіни: 0},
	{ПошукШляху: 0},
	{гравець: 0},
	{база: 0},
	{прапор: 0},
	{солдат: 0},
	{Турель: 0},
	{гармата: 0},
	{Куля: 0},
	{куля: 0},
	{Дотик: 0},
	{Текст: 0}
];

self.InstanceType = {
	Спрайт: class extends self.ISpriteInstance {},
	Стіни: class extends self.ITilemapInstance {},
	гравець: class extends self.ISpriteInstance {},
	база: class extends self.ISpriteInstance {},
	прапор: class extends self.ISpriteInstance {},
	солдат: class extends self.ISpriteInstance {},
	гармата: class extends self.ISpriteInstance {},
	куля: class extends self.ISpriteInstance {},
	Дотик: class extends self.IInstance {},
	Текст: class extends self.ITextInstance {}
}
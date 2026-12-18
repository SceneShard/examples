extends Control


func _ready() -> void:
	var label := %StatusLabel as Label
	if label != null:
		label.text = "Hello from SceneShard (Godot %s)" % Engine.get_version_info().get("string", "4.8")
